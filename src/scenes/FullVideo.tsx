import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ClosingCard } from "./ClosingCard";
import { MorPart, MOR_DURATION } from "./MorPart";
import { NonMorPart, NON_MOR_DURATION } from "./NonMorPart";
import { StatusTracker } from "./StatusTracker";

const TRANS = linearTiming({ durationInFrames: 20 });

// Total: MOR + NonMOR + StatusTracker + Closing  - transitions
// 1332 + 1332 + 210 + 180 - (3 × 20) = 3054 - 60 = 2994 frames
export const FULL_VIDEO_DURATION = 2994;

export const FullVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={MOR_DURATION}>
          <MorPart />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        <TransitionSeries.Sequence durationInFrames={NON_MOR_DURATION}>
          <NonMorPart />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        <TransitionSeries.Sequence durationInFrames={210}>
          <StatusTracker />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        <TransitionSeries.Sequence durationInFrames={180}>
          <ClosingCard />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
