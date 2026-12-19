import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { GILP_STATS, LIP_COUNTRIES, LIP_TABS, submitLipInterest, type LipTabId } from "./lipData";

interface LipHeaderProps {
  onSelectTab: (tab: LipTabId) => void;
}

/**
 * Slim Executive Education header matching the LIP editorial layout.
 */
export function LipHeader({ onSelectTab }: LipHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E5E2DA]">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 sm:px-8 h-[64px]">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center group" aria-label="Global Education Lab Home">
            <span className="flex flex-col text-[13px] font-bold leading-[0.95] tracking-[-0.02em] text-[#1A221E]">
              <span>global</span>
              <span>education</span>
              <span>lab</span>
            </span>
          </Link>
          <div className="h-7 w-px bg-[#D8D4CA]" />
          <span className="text-[13.5px] font-medium text-[#1A221E]">Executive Education</span>
        </div>

        <nav className="hidden md:flex items-center gap-7">
          <div className="group relative py-3 -my-3">
            <Link
              to="/programmes"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1A221E] hover:text-[#0B4629] transition-colors"
            >
              <span>Programmes</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#4A544E]" />
            </Link>
            <div className="absolute top-full left-0 hidden w-64 pt-1 group-hover:block z-50">
              <div className="rounded-[4px] border border-[#E5E2DA] bg-white p-1.5 shadow-lg">
                {[
                  { label: "All Programmes", to: "/programmes" },
                  { label: "Leading Innovation Programme", to: "/programmes/lip" },
                  { label: "Global India Leadership Programme", to: "/programmes/gilp" },
                  { label: "America Forward Programme", to: "/programmes/america-forward" },
                  { label: "Cambridge School Leadership", to: "/programmes/cslp" },
                  { label: "London School Leadership", to: "/programmes/llp" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block rounded-[2px] px-3 py-2 text-[13px] font-medium text-[#1A221E] hover:bg-[#F5F2EB] hover:text-[#0B4629] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            to="/about"
            className="text-[13px] font-medium text-[#1A221E] hover:text-[#0B4629] transition-colors"
          >
            About GEL
          </Link>

          <Link
            to="/contact"
            search={{ source: "Leading Innovation Programme" }}
            className="text-[13px] font-medium text-[#1A221E] hover:text-[#0B4629] transition-colors"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => onSelectTab("registration")}
            className="bg-[#0B4629] hover:bg-[#083820] text-white text-[12.5px] font-medium px-4 py-2 rounded-[2px] transition-colors cursor-pointer"
          >
            Register your interest
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center p-2 text-[#1A221E] hover:text-[#0B4629] cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E2DA] bg-white px-5 py-4 space-y-3">
          <Link
            to="/programmes"
            onClick={() => setMobileOpen(false)}
            className="block text-[14px] font-medium text-[#1A221E]"
          >
            Programmes
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="block text-[14px] font-medium text-[#1A221E]"
          >
            About GEL
          </Link>
          <Link
            to="/contact"
            search={{ source: "Leading Innovation Programme" }}
            onClick={() => setMobileOpen(false)}
            className="block text-[14px] font-medium text-[#1A221E]"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onSelectTab("registration");
            }}
            className="w-full bg-[#0B4629] text-white text-[13px] font-medium px-4 py-2.5 rounded-[2px] text-center cursor-pointer"
          >
            Register your interest
          </button>
        </div>
      )}
    </header>
  );
}

interface LipHeroProps {
  breadcrumb?: string[];
  eyebrow?: string;
  title: ReactNode;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageCaption?: string;
  extraContent?: ReactNode;
  onBreadcrumbClick?: (crumb: string) => void;
}

/**
 * Full-bleed split green/photo hero used across all LIP views.
 */
export function LipHero({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  imageCaption,
  extraContent,
  onBreadcrumbClick,
}: LipHeroProps) {
  return (
    <section className="relative bg-[#0B4629] overflow-hidden lg:min-h-[calc(100vh-148px)] lg:flex lg:items-center">
      {/* Right full-bleed photo on desktop */}
      <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%]">
        <img src={image} alt={imageAlt} className="h-full w-full object-cover object-center" />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16"
          style={{
            background: "linear-gradient(90deg, rgba(11,70,41,0.35) 0%, rgba(11,70,41,0) 100%)",
          }}
        />
        {imageCaption && (
          <span className="absolute bottom-3 right-4 text-[11px] italic text-white/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            {imageCaption}
          </span>
        )}
      </div>

      {/* Left full-width content */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="lg:w-[46%] py-10 sm:py-12 lg:py-12 lg:pr-10 text-white">
          {breadcrumb && breadcrumb.length > 0 && (
            <div className="mb-5 flex flex-wrap items-center gap-1.5 text-[11.5px] text-white/75">
              {breadcrumb.map((crumb, idx) => (
                <span key={crumb} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <span className="text-white/50">{breadcrumb.length > 2 ? ">" : "/"}</span>
                  )}
                  {onBreadcrumbClick && idx < breadcrumb.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => onBreadcrumbClick(crumb)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {crumb}
                    </button>
                  ) : (
                    <span>{crumb}</span>
                  )}
                </span>
              ))}
            </div>
          )}

          {eyebrow && (
            <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/80">
              {eyebrow}
            </p>
          )}

          <h1 className="font-serif font-semibold text-[2.6rem] sm:text-[3.15rem] lg:text-[3.55rem] leading-[1.03] tracking-[-0.02em] text-white">
            {title}
          </h1>

          <p className="mt-4 font-serif italic font-medium text-[1.18rem] sm:text-[1.28rem] leading-[1.35] text-white/90">
            {subtitle}
          </p>

          {extraContent}
        </div>
      </div>

      {/* Mobile / tablet hero image */}
      <div className="relative lg:hidden aspect-[16/10] w-full">
        <img src={image} alt={imageAlt} className="h-full w-full object-cover object-center" />
        {imageCaption && (
          <span className="absolute bottom-2.5 right-3 text-[11px] italic text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            {imageCaption}
          </span>
        )}
      </div>
    </section>
  );
}

interface LipSubNavProps {
  activeTab: LipTabId;
  onSelectTab: (tab: LipTabId) => void;
}

/**
 * Centered horizontal programme sub-navigation bar.
 */
export function LipSubNav({ activeTab, onSelectTab }: LipSubNavProps) {
  return (
    <nav
      className="bg-white border-b border-[#E5E2DA]"
      aria-label="Leading Innovation Programme sections"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar">
          {LIP_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`py-4 text-[13px] whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#0B4629] text-[#1A221E] font-semibold"
                    : "border-transparent text-[#4A544E] hover:text-[#1A221E] font-medium"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

/**
 * Three-column historical GILP participation stat block.
 */
export function GilpStatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0">
      {GILP_STATS.map((stat, index) => (
        <div
          key={stat.label}
          className={`${
            index > 0 ? "sm:border-l sm:border-[#D8D4CA] sm:pl-7" : ""
          } ${index < GILP_STATS.length - 1 ? "sm:pr-7" : ""}`}
        >
          <div className="font-serif font-semibold text-[2.6rem] sm:text-[2.9rem] leading-none tracking-[-0.02em] text-[#111A15]">
            {stat.value}
          </div>
          <div className="mt-2 text-[13px] text-[#4A544E]">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

interface LipInlineRegistrationFormProps {
  sourceTab: string;
  countryAsSelect?: boolean;
  footnoteInsideCard?: boolean;
  outsideFootnote?: string;
}

/**
 * Compact white registration card used on Overview and Who attends views.
 */
export function LipInlineRegistrationForm({
  sourceTab,
  countryAsSelect = false,
  footnoteInsideCard = true,
  outsideFootnote,
}: LipInlineRegistrationFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organisation: "",
    role: "",
    country: "",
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
      setFormData({ fullName: "", email: "", organisation: "", role: "", country: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <div className="bg-white p-6 sm:p-7 rounded-[2px] shadow-sm text-[#1A221E]">
        {status === "success" ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 className="h-9 w-9 text-[#0B4629] mx-auto" />
            <h3 className="font-serif text-2xl text-[#1A221E]">Thank you for your interest</h3>
            <p className="text-[13.5px] text-[#4A544E] max-w-sm mx-auto leading-relaxed">
              We have recorded your details and will share confirmed dates, fees and application
              details for the Leading Innovation Programme as they become available.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-2 text-[12.5px] font-medium text-[#0B4629] underline cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[12px] font-medium text-[#1A221E] mb-1">
                Full name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                className="w-full h-9 px-3 text-[13.5px] border border-[#D4D0C5] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#1A221E] mb-1">
                Work email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                className="w-full h-9 px-3 text-[13.5px] border border-[#D4D0C5] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[12px] font-medium text-[#1A221E] mb-1">
                  Organisation *
                </label>
                <input
                  type="text"
                  required
                  value={formData.organisation}
                  onChange={(e) => setFormData((p) => ({ ...p, organisation: e.target.value }))}
                  className="w-full h-9 px-3 text-[13.5px] border border-[#D4D0C5] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#1A221E] mb-1">Role *</label>
                <input
                  type="text"
                  required
                  value={formData.role}
                  onChange={(e) => setFormData((p) => ({ ...p, role: e.target.value }))}
                  className="w-full h-9 px-3 text-[13.5px] border border-[#D4D0C5] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#1A221E] mb-1">Country *</label>
              {countryAsSelect ? (
                <select
                  required
                  value={formData.country}
                  onChange={(e) => setFormData((p) => ({ ...p, country: e.target.value }))}
                  className="w-full h-9 px-3 text-[13.5px] border border-[#D4D0C5] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                >
                  <option value="">Select country</option>
                  {LIP_COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  required
                  value={formData.country}
                  onChange={(e) => setFormData((p) => ({ ...p, country: e.target.value }))}
                  className="w-full h-9 px-3 text-[13.5px] border border-[#D4D0C5] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                />
              )}
            </div>

            {status === "error" && (
              <p className="text-[12px] text-red-700">
                Unable to submit right now. Please try again or email info@globaledulab.com.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full bg-[#0B4629] hover:bg-[#083820] text-white text-[13px] font-medium h-10 rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Register your interest</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>

            {footnoteInsideCard && (
              <p className="text-[11px] text-[#5D6761] pt-0.5">
                Registration of interest does not guarantee admission.
              </p>
            )}
          </form>
        )}
      </div>

      {outsideFootnote && <p className="mt-2.5 text-[11px] text-white/80">{outsideFootnote}</p>}
    </div>
  );
}

interface LipBottomCtaBandProps {
  heading: string;
  subtitle: string;
  onRegister: () => void;
}

/**
 * Full-width dark green CTA banner used on Faculty and Programme details views.
 */
export function LipBottomCtaBand({ heading, subtitle, onRegister }: LipBottomCtaBandProps) {
  return (
    <section className="bg-[#0B4629] text-white py-11 sm:py-14">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-lg">
          <h2 className="font-serif font-semibold text-[2rem] sm:text-[2.35rem] leading-[1.1] tracking-[-0.02em] text-white">
            {heading}
          </h2>
          <p className="mt-3 font-serif italic text-[1.05rem] sm:text-[1.12rem] text-white/85 leading-snug">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-col items-start md:items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRegister}
            className="bg-[#F4EFE6] hover:bg-[#EAE3D5] text-[#0B4629] text-[13.5px] font-medium px-12 py-3.5 rounded-[2px] transition-colors cursor-pointer"
          >
            Register your interest
          </button>
          <Link
            to="/contact"
            search={{ source: "Leading Innovation Programme" }}
            className="text-[12px] text-white/90 underline underline-offset-4 hover:text-white transition-colors"
          >
            Discuss your fit with GEL
          </Link>
        </div>
      </div>
    </section>
  );
}

interface LipFooterProps {
  isOverview: boolean;
}

/**
 * Minimalist editorial footer matching the LIP screenshots.
 */
export function LipFooter({ isOverview }: LipFooterProps) {
  return (
    <footer className="bg-white border-t border-[#E5E2DA] py-7">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-[#4A544E]">
          <Link
            to="/"
            className="flex flex-col text-[12px] font-bold leading-[0.95] text-[#1A221E] mr-1"
          >
            <span>global</span>
            <span>education</span>
            <span>lab</span>
          </Link>
          <span className="h-6 w-px bg-[#D8D4CA]" />
          <span className="text-[#1A221E] font-medium">Global Education Lab</span>
          {isOverview ? (
            <>
              <span className="text-[#D0CCC2]">|</span>
              <a
                href="mailto:info@globaledulab.com"
                className="hover:text-[#0B4629] transition-colors"
              >
                info@globaledulab.com
              </a>
              <span className="text-[#D0CCC2]">|</span>
              <Link to="/privacy-policy" className="hover:text-[#0B4629] transition-colors">
                Privacy
              </Link>
              <span className="text-[#D0CCC2]">|</span>
              <Link to="/terms-of-service" className="hover:text-[#0B4629] transition-colors">
                Terms
              </Link>
            </>
          ) : (
            <>
              <Link to="/programmes" className="hover:text-[#0B4629] transition-colors">
                Programmes
              </Link>
              <Link
                to="/contact"
                search={{ source: "Leading Innovation Programme" }}
                className="hover:text-[#0B4629] transition-colors"
              >
                Contact
              </Link>
              <Link to="/privacy-policy" className="hover:text-[#0B4629] transition-colors">
                Privacy
              </Link>
              <Link to="/terms-of-service" className="hover:text-[#0B4629] transition-colors">
                Terms
              </Link>
            </>
          )}
        </div>

        <div className="text-[11px] text-[#5D6761] lg:text-right leading-relaxed max-w-md">
          {isOverview ? (
            <>
              Pre-launch design concept. GILP metrics reflect Global Education Lab.
              <br />
              Director quotation: Cambridge Judge Business School, 19 January 2026.
              <br />
              Programme arrangements subject to confirmation.
            </>
          ) : (
            <span className="italic">Leading Innovation Programme · Pre-launch design concept</span>
          )}
        </div>
      </div>
    </footer>
  );
}
