import { Header } from "@/components/layout/header";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#0a0614] text-white">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[#0a0614] bg-[url('/images/app-background.jpg')] bg-cover bg-center bg-no-repeat"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-gradient-to-br from-[#0a0614]/55 via-[#0a0614]/25 to-[#0a0614]/60"
      />
      <Header />
      <main className="relative z-10 flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto [scrollbar-gutter:stable]">
        <div className="relative z-10 flex flex-1 flex-col gap-6 p-4 pb-8 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
