import { Sidebar } from "@/components/layout/sidebar";

const MAIN_BG_URL = "/images/app-bg-unified-continuous.jpg";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#0a0614] text-white">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[#0a0614] bg-cover bg-left bg-no-repeat"
        style={{ backgroundImage: `url(${MAIN_BG_URL})` }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-gradient-to-br from-[#0a0614]/25 via-transparent to-[#0a0614]/40"
      />
      <Sidebar />
      <main className="relative z-10 flex min-h-screen min-w-0 flex-1 flex-col overflow-x-hidden">
        <div className="relative z-10 flex flex-1 flex-col gap-6 p-4 pb-8 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}