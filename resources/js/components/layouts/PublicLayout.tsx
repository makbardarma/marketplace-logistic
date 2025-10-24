import React from "react";
import PublicNavbar from "@/components/ui/navbar/PublicNavbar";
import PublicFooter from "@/components/ui/footer/PublicFooter";
import PageTransition from "@/components/common/PageTransition";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header>
        <PublicNavbar />
      </header>

      {/* Main Content dengan animasi */}
      <main className="flex-grow">
        <PageTransition>{children}</PageTransition>
      </main>

      {/* Footer */}
      <footer className="mt-auto">
        <PublicFooter />
      </footer>
    </div>
  );
}
