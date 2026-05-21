"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PrivacyModeProvider } from "@/contexts/PrivacyModeContext";
import { hasSeenOnboarding, markOnboardingSeen } from "@/lib/onboarding";
import { OnboardingModal } from "@/components/onboarding/OnboardingModal";
interface AppShellProps {
  children: React.ReactNode;
}

function AppShellInner({ children }: AppShellProps) {
  const pathname = usePathname();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setShowOnboarding(!hasSeenOnboarding());
    setIsReady(true);
  }, []);

  const handleOnboardingComplete = () => {
    markOnboardingSeen();
    setShowOnboarding(false);
  };

  return (
    <>
      <div key={pathname} className="page-transition">
        {children}
      </div>
      {isReady && showOnboarding && (
        <OnboardingModal onComplete={handleOnboardingComplete} />
      )}
    </>
  );
}

export function AppShell({ children }: AppShellProps) {
  return (
    <PrivacyModeProvider>
      <AppShellInner>{children}</AppShellInner>
    </PrivacyModeProvider>
  );
}
