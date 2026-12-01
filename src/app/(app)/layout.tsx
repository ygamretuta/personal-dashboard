import { Suspense, type ReactNode } from "react";
import { AppRail } from "@/components/app-rail";
import { DemoLink } from "@/components/demo-link";
import { ToastProvider } from "@/components/ui/toast";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <div className="flex h-dvh">
        <AppRail
          demoLink={
            <Suspense>
              <DemoLink />
            </Suspense>
          }
        />
        <main className="flex min-w-0 flex-1">{children}</main>
      </div>
    </ToastProvider>
  );
}
