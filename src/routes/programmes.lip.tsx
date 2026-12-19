import { buildMeta } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { LIP_TABS, type LipTabId } from "@/components/lip/lipData";
import { LearningView, OverviewView, WhoAttendsView } from "@/components/lip/LipPrimaryViews";
import {
  DetailsView,
  FacultyView,
  RegistrationView,
  TestimonialsView,
} from "@/components/lip/LipSecondaryViews";

const VALID_TABS = new Set<LipTabId>(LIP_TABS.map((t) => t.id));

function parseTab(raw: unknown): LipTabId {
  if (typeof raw === "string" && VALID_TABS.has(raw as LipTabId)) {
    return raw as LipTabId;
  }
  return "overview";
}

export const Route = createFileRoute("/programmes/lip")({
  validateSearch: (search: Record<string, unknown>): { tab?: LipTabId } => {
    const parsed = parseTab(search.tab);
    return parsed === "overview" ? {} : { tab: parsed };
  },
  head: () => buildMeta("/programmes/lip"),
  component: LeadingInnovationProgrammePage,
});

function LeadingInnovationProgrammePage() {
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeTab: LipTabId = tab ?? "overview";

  const handleSelectTab = (nextTab: LipTabId, scrollToId?: string) => {
    navigate({
      search: nextTab === "overview" ? {} : { tab: nextTab },
    });
    if (typeof window !== "undefined") {
      if (scrollToId) {
        window.setTimeout(() => {
          document
            .getElementById(scrollToId)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A221E] font-sans antialiased">
      <main className="flex-1">
        {activeTab === "overview" && <OverviewView onSelectTab={handleSelectTab} />}
        {activeTab === "learning" && <LearningView onSelectTab={handleSelectTab} />}
        {activeTab === "who-attends" && <WhoAttendsView onSelectTab={handleSelectTab} />}
        {activeTab === "faculty" && <FacultyView onSelectTab={handleSelectTab} />}
        {activeTab === "details" && <DetailsView onSelectTab={handleSelectTab} />}
        {activeTab === "testimonials" && <TestimonialsView onSelectTab={handleSelectTab} />}
        {activeTab === "registration" && <RegistrationView onSelectTab={handleSelectTab} />}
      </main>

      <Footer />
    </div>
  );
}
