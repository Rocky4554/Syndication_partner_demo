import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ClosingCard } from "./ClosingCard";
import { MorPart, MOR_DURATION } from "./MorPart";
import { NonMorPart, NON_MOR_DURATION } from "./NonMorPart";
import { StatusTracker } from "./StatusTracker";
import { WelcomeIntro, WELCOME_DURATION } from "./WelcomeIntro";

const TRANS = linearTiming({ durationInFrames: 20 });

// WelcomeIntro=150, MOR=1232, NonMOR=1556, StatusTracker=210, ClosingCard=180 — 4 transitions × 20 = 80
export const FULL_VIDEO_DURATION = WELCOME_DURATION + MOR_DURATION + NON_MOR_DURATION + 210 + 180 - 80;

export const FullVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* 0. Welcome to name.ai Syndication Program */}
        <TransitionSeries.Sequence durationInFrames={WELCOME_DURATION}>
          <WelcomeIntro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 1. Part 1 — MOR flow */}
        <TransitionSeries.Sequence durationInFrames={MOR_DURATION}>
          <MorPart />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 2. Part 2 — Non-MOR flow */}
        <TransitionSeries.Sequence durationInFrames={NON_MOR_DURATION}>
          <NonMorPart />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 3. Status tracking API */}
        <TransitionSeries.Sequence durationInFrames={210}>
          <StatusTracker />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={TRANS} />

        {/* 4. Closing card */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <ClosingCard />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
