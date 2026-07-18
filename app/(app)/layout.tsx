import type { ReactNode } from "react";
import { AuthGuard } from "@/features/auth/components/auth-guard";
import { AppHeader } from "@/components/layout/app-header";
import { ChatWidget } from "@/features/chat/components/chat-widget";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <div className="min-h-screen">
        <AppHeader />
        <main>{children}</main>
        <ChatWidget />
      </div>
    </AuthGuard>
  );
}