import { PageHeader } from "@/components/layout/page-header";
import { AiAssistantBanner } from "@/features/dashboard/components/ai-assistant-banner";
import { CollectionOverview } from "@/features/dashboard/components/collection-overview";
import { RecentActivity } from "@/features/dashboard/components/recent-activity";
import { StatCards } from "@/features/dashboard/components/stat-cards";

export function DashboardView() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="The Orb Reveals What Lies Within"
      />
      <StatCards />
      <div className="grid flex-1 gap-4 lg:grid-cols-2 lg:gap-5">
        <CollectionOverview />
        <RecentActivity />
      </div>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <AiAssistantBanner />
      </div>
    </>
  );
}