import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AdminDashboard } from "./AdminDashboard";
import { DomainResults } from "./DomainResults";
import { NameAiLander } from "./NameAiLander";
import { PartnerStorefront } from "./PartnerStorefront";
import { SearchInProgress } from "./SearchInProgress";
import { SettlementPanel } from "./SettlementPanel";
import { StripeCheckout } from "./StripeCheckout";
import { SuccessScreen } from "./SuccessScreen";
import { TitleCard } from "./TitleCard";
import { TransferTimeline } from "./TransferTimeline";

const TRANS = linearTiming({ durationInFrames: 12 });

export const NonMorPart: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* 1. Title card */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <TitleCard mode="non-mor" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 2. Partner storefront (non-MoR) */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <PartnerStorefront mode="non-mor" searchQuery="luxury real estate agency" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 3. Search in progress */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <SearchInProgress mode="non-mor" query="luxury real estate agency" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 4. Domain results — no prices shown */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <DomainResults mode="non-mor" query="luxury real estate agency" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 5. name.ai lander — price revealed */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <NameAiLander domain="estatevault.com" price={4799} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 6. Stripe checkout (name.ai branding) */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <StripeCheckout branding="nameai" domain="estatevault.com" price={4799} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 7. Success screen */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <SuccessScreen domain="estatevault.com" orderId="ord_ev5678" branding="nameai" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 8. Admin dashboard */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <AdminDashboard mode="non-mor" domain="estatevault.com" price={4799} commission={959} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 9. Transfer timeline */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <TransferTimeline />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 10. Settlement / payout panel */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <SettlementPanel mode="non-mor" domain="estatevault.com" price={4799} commission={959} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

export const NON_MOR_DURATION = 1332;
