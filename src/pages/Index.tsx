import { useState } from "react";
import OnboardingFlow from "@/components/onboarding/OnboardingFlow";
import TopNav from "@/components/layout/TopNav";
import BottomNav from "@/components/layout/BottomNav";
import HomeScreen from "@/components/screens/HomeScreen";
import CreateScreen from "@/components/screens/CreateScreen";
import SearchScreen from "@/components/screens/SearchScreen";
import ProfileScreen from "@/components/screens/ProfileScreen";
import RankingPanel from "@/components/feed/RankingPanel";
import { useOnboarding, useThemeMode, useUsername } from "@/hooks/useOnboarding";
import cosmicBg from "@/assets/cosmic-bg.jpg";

const Index = () => {
  const { completed, complete } = useOnboarding();
  const [activeTab, setActiveTab] = useState("home");
  const { username } = useUsername();
  useThemeMode();

  if (!completed) {
    return <OnboardingFlow onComplete={complete} />;
  }

  return (
    <div className="min-h-screen relative">
      {/* Cosmic background */}
      <div
        className="cosmic-bg"
        style={{ backgroundImage: `url(${cosmicBg})` }}
      />

      {/* Content */}
      <div className="relative z-10">
        <TopNav activeTab={activeTab} onNavigate={setActiveTab} username={username} />

        <main className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
          {activeTab === "home" && (
            <div className="flex gap-6">
              {/* Main feed */}
              <div className="flex-1 min-w-0">
                <HomeScreen />
              </div>
              {/* Sidebar - desktop only */}
              <div className="hidden lg:block w-80 flex-shrink-0 space-y-5">
                <RankingPanel />
                {/* Ad placeholder */}
                <div className="glass rounded-2xl p-5 text-center">
                  <p className="font-display text-sm font-bold text-accent mb-1">Get Fit with FitLife!</p>
                  <p className="text-xs text-muted-foreground mb-3">Join now and claim your 7-day free trial.</p>
                  <button className="rounded-full bg-gradient-to-r from-destructive to-destructive/80 px-6 py-2 text-xs font-semibold text-destructive-foreground shadow-md">
                    SIGN UP
                  </button>
                </div>
              </div>
            </div>
          )}
          {activeTab === "search" && <SearchScreen />}
          {activeTab === "create" && (
            <div className="max-w-2xl mx-auto">
              <CreateScreen />
            </div>
          )}
          {activeTab === "profile" && (
            <div className="max-w-2xl mx-auto">
              <ProfileScreen />
            </div>
          )}
        </main>

        <BottomNav active={activeTab} onNavigate={setActiveTab} />
      </div>
    </div>
  );
};

export default Index;
