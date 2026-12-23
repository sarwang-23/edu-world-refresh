import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  GraduationCap,
  Landmark,
  Loader2,
  MapPin,
  Target,
  Users,
  X,
} from "lucide-react";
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
import formalDinnerImg from "@/assets/gilp-dinner.png";
import alumniSamImg from "@/assets/alumni-sam.jpg";
import alumniFatinImg from "@/assets/alumni-fatin.jpg";
import alumniHershImg from "@/assets/alumni-hersh.jpg";
import alumniAashishImg from "@/assets/alumni-aashish.jpg";
import alumniGhanshyamImg from "@/assets/alumni-ghanshyam.png";
import alumniSamwerImg from "@/assets/alumni-samwer.jpg";
import alumniAshwiniImg from "@/assets/alumni-ashwini.jpg";
import alumniMarioImg from "@/assets/alumni-mario.jpg";

const LIP_TESTIMONIALS = [
  {
    name: "Sam Tully",
    role: "Trustee",
    org: "Pratham (UK)",
    cohort: "September 2026 Cohort",
    img: alumniSamImg,
    quote:
      "A week of intensive, high-quality learning across innovation, AI, governance, and strategy. Structure, faculty expertise, and diverse perspectives made it deeply impactful. It provided both big-picture insights and practical takeaways for navigating global business. It felt like a Rolls Royce.",
  },
  {
    name: "Dr. Fatin Al Zadjali",
    role: "L&D Head",
    org: "Bank Dhofar (Oman)",
    cohort: "September 2026 Cohort",
    img: alumniFatinImg,
    quote:
      "An enriching experience that combined frugal innovation, AI, governance, and storytelling into actionable leadership insights. The diverse cohort and engaging discussions made learning deeply practical. I left with new strategies, and renewed clarity on leading with purpose and impact.",
  },
  {
    name: "Hersh Shah",
    role: "CEO",
    org: "IRM India Affiliate",
    cohort: "September 2026 Cohort",
    img: alumniHershImg,
    quote:
      "Great meeting industry leaders, government officials, leading academicians from Cambridge University and entrepreneurs. A deeply enriching week at the prestigious University of Cambridge. Honoured to be invited to the 'Global India Leadership Programme' by Global Education Lab and Cambridge Judge Business School.",
  },
  {
    name: "Dr. Aashish Chaudhry",
    role: "MD",
    org: "Aakash Healthcare (India)",
    cohort: "September 2026 Cohort",
    img: alumniAashishImg,
    quote:
      "Frugal innovation came alive during the programme as a practical necessity, not theory. It reinforced that sustainable impact lies in affordable, last-mile solutions. Seeing 'jugaad' discussed at Cambridge affirmed that frugal innovation is globally relevant, and that the programme sets exactly the right foundation.",
  },
  {
    name: "Ghanshyam Tiwari",
    role: "Founder & Chief Business Officer",
    org: "Samajwadi Party | GoodEd Technologies",
    cohort: "September 2026 Cohort",
    img: alumniGhanshyamImg,
    quote:
      "It was a privilege to meet professors with thought leadership and professionals with global experience at the University of Cambridge. The opportunity to learn from diverse perspectives and engage with such accomplished leaders made the week truly enriching and memorable.",
  },
  {
    name: "Johannes Samwer",
    role: "MD",
    org: "Rhenus Lub (Germany)",
    cohort: "September 2026 Cohort",
    img: alumniSamwerImg,
    quote:
      "The programme offered insights into leadership communication and influence. Sessions on rhetoric and group discussions were particularly impactful, providing practical tools used by global leaders. A highly engaging experience that I would strongly recommend to anyone looking to enhance leadership effectiveness.",
  },
  {
    name: "Ashwini Ramakrishna",
    role: "Associate Director - Amazon (eCommerce), EMEA",
    org: "Kao Corporation",
    cohort: "September 2026 Cohort",
    img: alumniAshwiniImg,
    quote:
      "What happens when academia, entrepreneurship and corporate leadership come together in one room? I got to experience exactly that through the Global India Leadership Programme at Cambridge Judge Business School. I was thrilled to be accepted and invited to the Executive Programme, and the five days were a wonderful opportunity to step away from the day-to-day, challenge my thinking and learn alongside an inspiring group of leaders.",
  },
  {
    name: "Dr. Johannes Mario Schmidt",
    role: "MD",
    org: "Lingel Windows and Doors Technologies (India)",
    cohort: "September 2026 Cohort",
    img: alumniMarioImg,
    quote:
      "A dynamic and engaging programme that brings together like-minded global leaders. The blend of sessions and discussion creates continuous learning opportunities. Even early into the programme, the value of connections and insights is clear, highly recommend joining if you get the chance.",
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
            <div className="mt-5 border-t border-[#E5E2DA] pt-4">
              <a
                href="https://www.jbs.cam.ac.uk/people/jaideep-prabhu/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0B4629] underline underline-offset-4 hover:text-[#083820] transition-colors"
              >
                <span>View full profile at Cambridge Judge Business School</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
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

  const glanceItems = [
    { icon: Calendar, label: "Duration", value: "5 days" },
    { icon: MapPin, label: "Location", value: "Cambridge,\nUnited Kingdom" },
    { icon: Users, label: "Format", value: "In-person\nexecutive\nprogramme" },
    { icon: Clock, label: "Programme hours", value: "9.00 am – 5.00 pm\n(typically)" },
    { icon: Award, label: "Certification", value: "Cambridge Judge\nBusiness School" },
    { icon: GraduationCap, label: "Programme Director", value: "Professor\nJaideep Prabhu" },
  ];

  const feeIncludesLeft = [
    "Tuition and academic sessions",
    "All programme learning materials",
    "Cambridge Judge certification",
    "Accommodation for the programme",
  ];

  const feeIncludesRight = [
    "Daily breakfast",
    "Daily lunch",
    "Refreshments and snacks during breaks",
    "One Cambridge formal dinner",
    "Guided Cambridge tour",
  ];

  const structuredPillars = [
    {
      icon: Users,
      title: "Academic Sessions",
      description:
        "Research-led perspectives and frameworks on frugal innovation, AI, strategy and leadership.",
    },
    {
      icon: Award,
      title: "Executive Workshops",
      description: "Hands-on, interactive sessions to apply ideas to real business challenges.",
    },
    {
      icon: GraduationCap,
      title: "Peer Learning",
      description:
        "Curated discussions with senior executives and entrepreneurs across markets and sectors.",
    },
    {
      icon: Landmark,
      title: "Site Visits & External Engagement",
      description: "Selected visits and conversations within the Cambridge innovation ecosystem.",
    },
    {
      icon: Target,
      title: "Reflection & Application",
      description:
        "Time to connect the learning and consider implications for your organisation or venture.",
    },
  ];

  const typicalDay = [
    { time: "08.00 – 09.00", text: "Breakfast" },
    {
      time: "09.00 – 12.30",
      text: "Academic sessions, workshops or facilitated discussion",
    },
    { time: "12.30 – 13.30", text: "Lunch" },
    {
      time: "13.30 – 17.00",
      text: "Academic sessions, workshops, site visits or applied learning",
    },
    {
      time: "Evening",
      text: "Selected networking, reflection or programme activities",
    },
  ];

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
        imageAlt="Executive participants conversing at Cambridge Judge Business School"
        imageCaption="Programme participants at Cambridge"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="details" onSelectTab={onSelectTab} />

      {/* Section: Programme at a Glance strip */}
      <section className="relative z-10 bg-white pt-10 sm:pt-14 pb-6">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="overflow-hidden rounded-[14px] border border-[#E5E2DA] bg-white shadow-[0_22px_50px_-24px_rgba(11,70,41,0.22)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-3 relative overflow-hidden bg-gradient-to-br from-[#0B4629] via-[#0E5130] to-[#08351F] px-7 py-7 flex flex-col justify-center">
                <span className="h-[2px] w-8 bg-[#D4AF37] mb-3" aria-hidden="true" />
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E4C87F] mb-1.5">
                  Executive Summary
                </p>
                <h2 className="font-serif font-semibold text-[1.75rem] leading-[1.08] text-white">
                  Programme
                  <br />
                  at a Glance
                </h2>
              </div>

              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#ECE8DF] bg-[#FAF8F4]">
                {glanceItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="group flex flex-col items-center text-center px-3.5 py-6 justify-start transition-colors duration-200 hover:bg-white"
                    >
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B4629]/[0.08] text-[#0B4629] ring-1 ring-[#0B4629]/15 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                      </div>
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-[#66706A] leading-tight">
                        {item.label}
                      </span>
                      <span className="mt-1.5 font-sans text-[12px] font-semibold text-[#111A15] leading-[1.35] whitespace-pre-line">
                        {item.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: The Programme */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="h-[2px] w-7 bg-[#C9A227]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B4629]">
                  Overview
                </span>
              </div>
              <h2 className="font-serif font-semibold text-[2.2rem] sm:text-[2.6rem] leading-[1.08] tracking-[-0.02em] text-[#111A15]">
                The Programme
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 font-sans text-[15px] leading-[1.78] text-[#3F4843]">
              <p className="font-serif text-[1.35rem] sm:text-[1.48rem] leading-[1.45] text-[#111A15] font-medium">
                The Leading Innovation Programme is a five-day, intensive learning experience that
                brings together Cambridge Judge faculty, practical workshops, peer discussion, site
                visits and access to the wider Cambridge innovation ecosystem.
              </p>
              <p className="text-[14.5px] leading-[1.75] text-[#4A544E]">
                Throughout the programme, a dedicated programme expert will support the cohort,
                connect insights across sessions and help participants apply the learning to their
                own leadership and business challenges.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { stat: "5 Days", label: "Immersive residential format" },
                  { stat: "Cambridge", label: "Ecosystem & faculty access" },
                  { stat: "1-on-1", label: "Dedicated expert support" },
                ].map((chip) => (
                  <div
                    key={chip.stat}
                    className="rounded-[10px] border border-[#E5E2DA] bg-[#FAF8F4] px-4 py-3.5"
                  >
                    <p className="font-serif font-semibold text-[1.35rem] text-[#0B4629] leading-none">
                      {chip.stat}
                    </p>
                    <p className="mt-1.5 font-sans text-[11.5px] text-[#566059]">{chip.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Programme Fee */}
      <section className="bg-[#FAF8F4] py-14 sm:py-18 border-y border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-[2px] w-7 bg-[#C9A227]" aria-hidden="true" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B4629]">
              Investment
            </span>
          </div>
          <h2 className="font-serif font-semibold text-[2.15rem] sm:text-[2.55rem] leading-[1.1] tracking-[-0.02em] text-[#111A15]">
            Programme Fee
          </h2>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
            <div className="lg:col-span-4">
              <div className="relative h-full overflow-hidden rounded-[16px] bg-gradient-to-br from-[#0B4629] via-[#0F5232] to-[#072F1B] p-8 sm:p-9 text-center text-white shadow-[0_24px_50px_-20px_rgba(11,70,41,0.5)] flex flex-col justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-[#D4AF37]/15 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-white/5 blur-2xl"
                />
                <p className="relative font-sans text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#E4C87F]">
                  All-Inclusive Fee
                </p>
                <div className="relative mt-3 font-serif font-semibold text-[3.85rem] sm:text-[4.25rem] leading-none tracking-[-0.02em] text-white">
                  £6,800
                </div>
                <div className="relative mx-auto my-5 h-px w-12 bg-[#D4AF37]/60" />
                <p className="relative font-sans text-[12.5px] leading-relaxed text-white/80">
                  Covers tuition, materials, accommodation, dining, formal dinner and guided tour.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="h-full rounded-[16px] border border-[#E5E2DA] bg-white p-7 sm:p-9 shadow-[0_14px_34px_-22px_rgba(17,26,21,0.18)] flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-[#0B4629]">
                    The fee includes
                  </h3>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                    <ul className="space-y-2.5">
                      {feeIncludesLeft.map((item) => {
                        const isHighlighted = item === "Accommodation for the programme";
                        return (
                          <li
                            key={item}
                            className={`flex items-start gap-3 font-sans text-[13.5px] ${
                              isHighlighted
                                ? "rounded-[8px] border border-[#C9A227]/45 bg-[#FBF6E6] px-3 py-2 font-semibold text-[#0B4629] -mx-3"
                                : "px-0 py-0.5 text-[#222B26]"
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isHighlighted
                                  ? "bg-[#0B4629] text-[#E4C87F]"
                                  : "bg-[#0B4629]/10 text-[#0B4629]"
                              }`}
                            >
                              <Check className="h-3 w-3" strokeWidth={2.6} />
                            </span>
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                    <ul className="space-y-2.5">
                      {feeIncludesRight.map((item) => {
                        const isHighlighted = item === "One Cambridge formal dinner";
                        return (
                          <li
                            key={item}
                            className={`flex items-start gap-3 font-sans text-[13.5px] ${
                              isHighlighted
                                ? "rounded-[8px] border border-[#C9A227]/45 bg-[#FBF6E6] px-3 py-2 font-semibold text-[#0B4629] -mx-3"
                                : "px-0 py-0.5 text-[#222B26]"
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isHighlighted
                                  ? "bg-[#0B4629] text-[#E4C87F]"
                                  : "bg-[#0B4629]/10 text-[#0B4629]"
                              }`}
                            >
                              <Check className="h-3 w-3" strokeWidth={2.6} />
                            </span>
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 border-t border-[#ECE8DF] pt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-sans text-[12px] italic text-[#5D6761]">
                    International travel to and from Cambridge and personal expenses are not
                    included.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectTab("registration")}
                    className="inline-flex items-center gap-1.5 font-sans text-[12.5px] font-semibold text-[#0B4629] hover:text-[#083820] transition-colors cursor-pointer"
                  >
                    <span>Register interest</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Accommodation in Cambridge */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 space-y-16 sm:space-y-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -left-3 inset-0 rounded-[14px] border border-[#C9A227]/35 bg-[#F5F2EB]"
                />
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[12px] border border-[#E5E2DA] shadow-[0_22px_45px_-22px_rgba(17,26,21,0.3)]">
                  <img
                    src={LIP_IMAGES.cambridgeSkyline}
                    alt="Historic Cambridge college architecture"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />
                  <span className="absolute bottom-3.5 left-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/95">
                    Cambridge, UK
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="h-[2px] w-7 bg-[#C9A227]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B4629]">
                  Your Stay
                </span>
              </div>
              <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.4rem] leading-[1.1] tracking-[-0.02em] text-[#111A15]">
                Accommodation in Cambridge
              </h2>
              <p className="mt-3.5 font-sans text-[14.5px] leading-[1.72] text-[#3F4843]">
                The programme fee includes accommodation in a{" "}
                <strong className="font-semibold text-[#111A15]">4-star hotel</strong> or equivalent
                accommodation provided by a Cambridge College, depending on availability at the time
                of confirmation.
              </p>

              <div className="mt-6 rounded-[12px] border border-[#E5E2DA] bg-[#FAF8F4] p-5 sm:p-6 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B4629] text-[#E4C87F] shadow-sm">
                  <Landmark className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-sans text-[14px] font-semibold text-[#111A15]">
                    What does Cambridge College accommodation mean?
                  </h3>
                  <p className="mt-1.5 font-sans text-[13px] leading-[1.68] text-[#4A544E]">
                    The University of Cambridge is made up of a community of individual colleges,
                    many of which have been part of Cambridge life for centuries. Where available,
                    participants may stay within accommodation operated by one of these colleges,
                    providing a distinctive Cambridge experience in a historic and inspiring
                    setting. Accommodation varies between colleges and rooms and is arranged based
                    on availability and programme requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Alternating row: Formal Dinner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-4 border-t border-[#ECE8DF]">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="h-[2px] w-7 bg-[#C9A227]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B4629]">
                  Signature Evening
                </span>
              </div>
              <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.4rem] leading-[1.1] tracking-[-0.02em] text-[#111A15]">
                What is a Cambridge Formal Dinner?
              </h2>
              <div className="mt-4 space-y-3.5 font-sans text-[14.5px] leading-[1.72] text-[#3F4843]">
                <p>
                  Formal dinners are a distinctive part of Cambridge collegiate life. Traditionally
                  held within a college dining hall, they bring together members of the community
                  and invited guests in a setting that encourages conversation, reflection and
                  exchange beyond the classroom.
                </p>
                <p>
                  For the Leading Innovation Programme, the formal dinner will be a special evening
                  with a distinguished guest who will amplify the learning. It offers an intimate,
                  premium setting for meaningful conversation and high-quality networking with
                  fellow participants across industries and markets.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -right-3 inset-0 rounded-[14px] border border-[#C9A227]/35 bg-[#F5F2EB]"
                />
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[12px] border border-[#E5E2DA] shadow-[0_22px_45px_-22px_rgba(17,26,21,0.3)]">
                  <img
                    src={formalDinnerImg}
                    alt="Candlelit Cambridge formal dinner in a historic college dining hall"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />
                  <span className="absolute bottom-3.5 left-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/95">
                    College Dining Hall
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: A Structured Five-Day Experience — Dark Luxury Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2316] via-[#0F311F] to-[#081A10] py-16 sm:py-20 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-7 bg-[#D4AF37]" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4C87F]">
                Programme Architecture
              </span>
            </div>
            <h2 className="font-serif font-semibold text-[2.15rem] sm:text-[2.6rem] leading-[1.08] tracking-[-0.02em] text-white">
              A Structured Five-Day Experience
            </h2>
            <p className="mt-3 font-sans text-[14px] leading-relaxed text-white/75">
              A connected learning journey that combines academic insights with real-world
              application and rich engagement.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {structuredPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group rounded-[12px] border border-white/12 bg-white/[0.04] p-5 backdrop-blur-[2px] transition-all duration-300 hover:border-[#D4AF37]/45 hover:bg-white/[0.08] hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#E4C87F] ring-1 ring-[#D4AF37]/30">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                    </div>
                    <span className="font-serif text-[1.15rem] font-medium text-white/35">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-sans text-[14px] font-semibold text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 font-sans text-[12.5px] leading-[1.6] text-white/70">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section: Typical Programme Day */}
      <section className="bg-[#FAF8F4] py-14 sm:py-20 border-b border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-7 bg-[#C9A227]" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B4629]">
                Daily Rhythm
              </span>
            </div>
            <h2 className="font-serif font-semibold text-[2.15rem] sm:text-[2.5rem] leading-[1.1] tracking-[-0.02em] text-[#111A15]">
              Typical Programme Day
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {typicalDay.map((slot, idx) => (
              <div key={slot.time} className="relative flex items-stretch">
                <div className="group flex w-full flex-col justify-center rounded-[14px] border border-[#E5E2DA] bg-white px-5 py-7 text-center shadow-[0_12px_30px_-20px_rgba(17,26,21,0.16)] transition-all duration-300 hover:border-[#0B4629]/35 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-18px_rgba(11,70,41,0.22)]">
                  <span className="inline-block mx-auto rounded-full bg-[#0B4629]/[0.08] px-3.5 py-1.5 font-sans text-[11.5px] font-bold tracking-[0.02em] text-[#0B4629]">
                    {slot.time}
                  </span>
                  <p className="mt-4 font-sans text-[13px] leading-[1.55] text-[#2F3833]">
                    {slot.text}
                  </p>
                </div>
                {idx < typicalDay.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0B4629]/60 z-10"
                  />
                )}
              </div>
            ))}
          </div>

          <p className="mt-7 font-sans text-[12px] italic text-[#5D6761] text-center lg:text-left">
            The schedule above is illustrative. The precise timetable, faculty sessions, site visits
            and evening activities may vary according to the final programme design and
            availability.
          </p>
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
  const [activeTestimonial, setActiveTestimonial] = useState<(typeof LIP_TESTIMONIALS)[number] | null>(
    null,
  );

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

      {/* Delegate Perspectives Grid */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#095330]">
                Alumni Voices
              </span>
            </div>
            <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.45rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
              Reflections from past cohorts
            </h2>
            <p className="mt-2.5 font-sans text-[13.5px] leading-relaxed text-[#4A544E]">
              Hear how senior leaders, founders and executives applied their Cambridge experience
              across industries and markets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LIP_TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                onClick={() => setActiveTestimonial(item)}
                className="group cursor-pointer flex overflow-hidden rounded-[22px] bg-[#FAF8F4] border border-[#E5E2DA] text-[#111A15] shadow-[0_10px_28px_-16px_rgba(17,26,21,0.18)] hover:shadow-[0_16px_36px_-16px_rgba(9,83,48,0.22)] hover:border-[#095330]/35 transition-all duration-300 hover:-translate-y-1 min-h-[250px]"
              >
                <div className="w-[42%] shrink-0 overflow-hidden bg-[#ECE8DF]">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 min-w-0">
                  <div>
                    <span
                      aria-hidden="true"
                      className="block font-serif text-[2.2rem] leading-[0.7] text-[#C9A227] select-none mb-2"
                    >
                      “
                    </span>
                    <p className="font-sans italic text-[12.5px] leading-[1.5] text-[#4A544E] line-clamp-4">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <p className="font-sans text-[13px] font-bold text-[#111A15] leading-snug">
                      {item.name}
                    </p>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.04em] text-[#5D6761] leading-snug mt-0.5">
                      {item.role}
                    </p>
                    <p className="font-sans text-[10.5px] text-[#6B746E] leading-snug mt-0.5">
                      {item.org}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 font-sans text-[11.5px] font-semibold text-[#C9A227] group-hover:text-[#0B4629] transition-colors">
                      <span>Read more</span>
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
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

      {activeTestimonial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveTestimonial(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-[20px] bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveTestimonial(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F2EB] text-[#4A544E] hover:bg-[#E5E2DA] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-4 pr-10">
              <img
                src={activeTestimonial.img}
                alt={activeTestimonial.name}
                className="h-16 w-16 rounded-full object-cover object-top border border-[#E5E2DA] shrink-0"
              />
              <div>
                <h3 className="font-sans text-[1.2rem] font-bold text-[#111A15] leading-tight">
                  {activeTestimonial.name}
                </h3>
                <p className="font-sans text-[13px] font-medium text-[#095330] mt-0.5">
                  {activeTestimonial.role} · {activeTestimonial.org}
                </p>
                <span className="mt-1.5 inline-flex items-center rounded-full bg-[#FBF4DE] px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.08em] text-[#9A7418]">
                  {activeTestimonial.cohort}
                </span>
              </div>
            </div>

            <div className="mt-5 rounded-[12px] border border-[#ECE8DF] bg-[#FAF8F4] p-5">
              <p className="font-sans text-[14px] leading-[1.7] text-[#3A433E]">
                “{activeTestimonial.quote}”
              </p>
            </div>
          </div>
        </div>
      )}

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
                    title: "Programme details",
                    desc: "Receive the confirmed prospectus, dates and fee information.",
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
                  <dd className="mt-0.5 font-semibold text-white">
                    Cambridge Judge Business School
                  </dd>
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
            Historical participation across GEL’s Global India Leadership Programme (GILP) cohorts.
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
