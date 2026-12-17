import { buildMeta } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { LIP_TABS, type LipTabId } from "@/components/lip/lipData";
import { LipFooter, LipHeader } from "@/components/lip/LipShared";
import { LearningView, OverviewView, WhoAttendsView } from "@/components/lip/LipPrimaryViews";
import { DetailsView, FacultyView, RegistrationView } from "@/components/lip/LipSecondaryViews";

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

  const handleSelectTab = (nextTab: LipTabId) => {
    navigate({
      search: nextTab === "overview" ? {} : { tab: nextTab },
    });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A221E] font-sans antialiased">
      <LipHeader onSelectTab={handleSelectTab} />

      <main className="flex-1">
        {activeTab === "overview" && <OverviewView onSelectTab={handleSelectTab} />}
        {activeTab === "learning" && <LearningView onSelectTab={handleSelectTab} />}
        {activeTab === "who-attends" && <WhoAttendsView onSelectTab={handleSelectTab} />}
        {activeTab === "faculty" && <FacultyView onSelectTab={handleSelectTab} />}
        {activeTab === "details" && <DetailsView onSelectTab={handleSelectTab} />}
        {activeTab === "registration" && <RegistrationView onSelectTab={handleSelectTab} />}
      </main>

      <LipFooter isOverview={activeTab === "overview"} />
    </div>
  );
}
