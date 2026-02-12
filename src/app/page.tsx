import { HeroSection } from "@/components/gen-x/HeroSection";
import { ThisIsForYouSection } from "@/components/gen-x/ThisIsForYouSection";
import { WhatsHappeningSection } from "@/components/gen-x/WhatsHappeningSection";
import { NotSelfHelpSection } from "@/components/gen-x/NotSelfHelpSection";
import { QuizCtaSection } from "@/components/gen-x/QuizCtaSection";
import { BridgeSection } from "@/components/gen-x/BridgeSection";
import { InternalDialogueSection } from "@/components/gen-x/InternalDialogueSection";
import { WhatKeepsYouStuckSection } from "@/components/gen-x/WhatKeepsYouStuckSection";
import { TheRealIssueSection } from "@/components/gen-x/TheRealIssueSection";
import { WhatChangesSection } from "@/components/gen-x/WhatChangesSection";
import { MomentOfChoiceSection } from "@/components/gen-x/MomentOfChoiceSection";
import { TwoWaysSection } from "@/components/gen-x/TwoWaysSection";
import { Footer } from "@/components/gen-x/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-warm-cream">
      <HeroSection />
      <ThisIsForYouSection />
      <WhatsHappeningSection />
      <NotSelfHelpSection />
      <QuizCtaSection />
      <BridgeSection />
      <InternalDialogueSection />
      <WhatKeepsYouStuckSection />
      <TheRealIssueSection />
      <WhatChangesSection />
      <MomentOfChoiceSection />
      <TwoWaysSection />
      <Footer />
    </main>
  );
}
