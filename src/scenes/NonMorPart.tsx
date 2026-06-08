import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AdminDashboard } from "./AdminDashboard";
import { CartPage } from "./CartPage";
import { DomainResults } from "./DomainResults";
import { DomainTransfer } from "./DomainTransfer";
import { NameAiLander } from "./NameAiLander";
import { PartnerStorefront } from "./PartnerStorefront";
import { SearchInProgress } from "./SearchInProgress";
import { SettlementPanel } from "./SettlementPanel";
import { StripeCheckout } from "./StripeCheckout";
import { SuccessScreen } from "./SuccessScreen";
import { TitleCard } from "./TitleCard";
import { TEAL, VIOLET } from "../data";

// Brief zoom-in intro before the Non-MoR flow — gives the viewer a beat to reset
const PartIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dramatic scale-up entrance (Apple-style)
  const zoomSpring = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 60 } });
  const scale = interpolate(zoomSpring, [0, 1], [0.18, 1]);
  const op    = interpolate(zoomSpring, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });

  // Subtitle line fades in after zoom lands
  const subOp = interpolate(frame - 30, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", opacity: op, transform: `scale(${scale})` }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: TEAL, letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: DM_SANS, marginBottom: 18 }}>
          Part 2
        </div>
        <div style={{ fontSize: 76, fontWeight: 900, color: "#ffffff", fontFamily: DM_SANS, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
          Non-MoR<br />
          <span style={{ color: TEAL }}>Partner</span>
        </div>
        <div style={{ opacity: subOp, fontSize: 22, color: "#64748b", fontFamily: DM_SANS, marginTop: 22 }}>
          Buyer pays on <span style={{ color: TEAL }}>name.ai</span> · Partner earns commission
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TRANS = linearTiming({ durationInFrames: 12 });

export const NonMorPart: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* 1. Zoom-in intro — 3 s pause with dramatic reveal */}
        <TransitionSeries.Sequence durationInFrames={90}>
          <PartIntro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 2. Title card — 5 s */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <TitleCard mode="non-mor" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 3. Partner storefront — buyer searches on PartnerApp */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <PartnerStorefront mode="non-mor" searchQuery="luxury real estate agency" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 4. Search in progress */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <SearchInProgress mode="non-mor" query="luxury real estate agency" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 5. Domain results — no prices shown */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <DomainResults mode="non-mor" query="luxury real estate agency" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 6. Highlight card 0 + click Pay with name.ai */}
        <TransitionSeries.Sequence durationInFrames={90}>
          <DomainResults mode="non-mor" query="luxury real estate agency" highlightIndex={0} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 7. name.ai lander — price revealed, buyer clicks Buy Now */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <NameAiLander domain="estatevault.com" price={4799} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 8. Cart — buyer reviews order on name.ai */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <CartPage domain="estatevault.com" price={4799} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 9. Stripe checkout (name.ai branding) */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <StripeCheckout branding="nameai" domain="estatevault.com" price={4799} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 10. Success screen */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <SuccessScreen domain="estatevault.com" orderId="ord_ev5678" branding="nameai" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 11. Admin dashboard */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <AdminDashboard mode="non-mor" domain="estatevault.com" price={4799} commission={959} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 12. Domain transfer animation */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <DomainTransfer domain="estatevault.com" mode="non-mor" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 13. Settlement / payout panel */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <SettlementPanel mode="non-mor" domain="estatevault.com" price={4799} commission={959} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

// 90+150+150+100+120+90+150+120+150+100+150+180+150 = 1700. Transitions: 12×12=144. Total: 1556.
export const NON_MOR_DURATION = 1556;
