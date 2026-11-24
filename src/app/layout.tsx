import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";
import MobileNav from "@/components/layout/MobileNav";
import OnboardingModal from "@/components/modals/OnboardingModal";

export const metadata: Metadata = {
  title: "Think-Off | Where Thinking Becomes Competition",
  description: "A competitive knowledge-sharing and problem-solving social network for Indian & global students. Think. Solve. Submit. Compete.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground antialiased min-h-screen flex">
        <AuthProvider>
          {/* Desktop Persistent Sidebar */}
          <AppSidebar />

          {/* Main App Container */}
          <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
            <AppHeader />
            <main className="flex-1 min-w-0">
              {children}
            </main>
          </div>

          {/* Mobile Bottom Navigation */}
          <MobileNav />

          {/* Onboarding Dialog */}
          <OnboardingModal />
        </AuthProvider>
      </body>
    </html>
  );
}
