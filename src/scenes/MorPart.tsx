import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AdminDashboard } from "./AdminDashboard";
import { DomainResults } from "./DomainResults";
import { PartnerStorefront } from "./PartnerStorefront";
import { SearchInProgress } from "./SearchInProgress";
import { SettlementPanel } from "./SettlementPanel";
import { StripeCheckout } from "./StripeCheckout";
import { SuccessScreen } from "./SuccessScreen";
import { TitleCard } from "./TitleCard";
import { TransferTimeline } from "./TransferTimeline";

const TRANS = linearTiming({ durationInFrames: 12 });

export const MorPart: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* 1. Title card — 6 s */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <TitleCard mode="mor" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 2. Partner storefront + typing — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <PartnerStorefront mode="mor" searchQuery="fitness brand" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 3. Search in progress — 4 s */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <SearchInProgress mode="mor" query="fitness brand" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 4. Domain results grid — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <DomainResults mode="mor" query="fitness brand" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 5. Domain highlighted — 3 s */}
        <TransitionSeries.Sequence durationInFrames={90}>
          <DomainResults mode="mor" query="fitness brand" highlightIndex={0} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 6. Stripe checkout (partner) — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <StripeCheckout branding="partner" domain="fitpulse.ai" price={2499} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 7. Success screen — 4 s */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <SuccessScreen domain="fitpulse.ai" orderId="ord_fp1234" branding="partner" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 8. Admin dashboard — 6 s */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <AdminDashboard mode="mor" domain="fitpulse.ai" price={2499} commission={399} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 9. Transfer timeline — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <TransferTimeline />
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

// Total: 180+150+120+150+90+150+120+180+150+150 - (9 transitions × 12) = 1440 - 108 = 1332 frames = 44.4 s
export const MOR_DURATION = 1332;
