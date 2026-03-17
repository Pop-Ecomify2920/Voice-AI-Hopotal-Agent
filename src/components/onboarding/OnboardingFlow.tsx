import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import OnboardingSplash from "./OnboardingSplash";
import OnboardingLanguage from "./OnboardingLanguage";
import OnboardingUsername from "./OnboardingUsername";
import OnboardingTutorial from "./OnboardingTutorial";
import OnboardingTheme from "./OnboardingTheme";
import { useLanguage, useUsername, useThemeMode } from "@/hooks/useOnboarding";

interface Props {
  onComplete: () => void;
}

export default function OnboardingFlow({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const { language, setLanguage } = useLanguage();
  const { setUsername } = useUsername();
  const { mode, setMode } = useThemeMode();

  return (
    <AnimatePresence mode="wait">
      {step === 0 && <OnboardingSplash key="splash" onNext={() => setStep(1)} />}
      {step === 1 && (
        <OnboardingLanguage
          key="lang"
          selected={language}
          onSelect={setLanguage}
          onNext={() => setStep(2)}
        />
      )}
      {step === 2 && (
        <OnboardingUsername
          key="user"
          onNext={(name) => {
            if (name) setUsername(name);
            setStep(3);
          }}
        />
      )}
      {step === 3 && <OnboardingTutorial key="tutorial" onNext={() => setStep(4)} />}
      {step === 4 && (
        <OnboardingTheme
          key="theme"
          mode={mode}
          onSelect={setMode}
          onNext={onComplete}
        />
      )}
    </AnimatePresence>
  );
}
