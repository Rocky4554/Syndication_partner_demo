import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AdminDashboard } from "./AdminDashboard";
import { DomainResults } from "./DomainResults";
import { DomainTransfer } from "./DomainTransfer";
import { PartnerStorefront } from "./PartnerStorefront";
import { SearchInProgress } from "./SearchInProgress";
import { SettlementPanel } from "./SettlementPanel";
import { StripeCheckout } from "./StripeCheckout";
import { SuccessScreen } from "./SuccessScreen";
import { TitleCard } from "./TitleCard";

const TRANS = linearTiming({ durationInFrames: 12 });

export const MorPart: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* 1. Title card — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <TitleCard mode="mor" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 2. Partner storefront + typing — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <PartnerStorefront mode="mor" searchQuery="fitness brand" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 3. Search in progress — 3.3 s */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <SearchInProgress mode="mor" query="fitness brand" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 4. Domain results browse — 4 s */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <DomainResults mode="mor" query="fitness brand" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 5. Domain highlight + Buy Now click — 3 s */}
        <TransitionSeries.Sequence durationInFrames={90}>
          <DomainResults mode="mor" query="fitness brand" highlightIndex={0} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 6. Stripe checkout (partner Stripe) — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <StripeCheckout branding="partner" domain="fitpulse.ai" price={2499} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 7. Success screen — 3.3 s */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <SuccessScreen domain="fitpulse.ai" orderId="ord_fp1234" branding="partner" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 8. Admin dashboard — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <AdminDashboard mode="mor" domain="fitpulse.ai" price={2499} commission={399} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 9. Domain transfer animation — 6 s */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <DomainTransfer domain="fitpulse.ai" mode="mor" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 10. Settlement panel — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <SettlementPanel mode="mor" domain="fitpulse.ai" price={2499} commission={399} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

// 150+150+100+120+90+150+100+150+180+150 = 1340. Transitions: 9×12=108. Total: 1232.
export const MOR_DURATION = 1232;
