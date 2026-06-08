import React from "react";
import { Composition, Folder } from "remotion";
import { MorPart, MOR_DURATION } from "./scenes/MorPart";
import { NonMorPart, NON_MOR_DURATION } from "./scenes/NonMorPart";
import { FullVideo, FULL_VIDEO_DURATION } from "./scenes/FullVideo";
import { StatusTracker } from "./scenes/StatusTracker";
import { ClosingCard } from "./scenes/ClosingCard";
import { WelcomeIntro, WELCOME_DURATION } from "./scenes/WelcomeIntro";

const W = 1920;
const H = 1080;
const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PartnerDemoVideo"
        component={FullVideo}
        durationInFrames={FULL_VIDEO_DURATION}
        fps={FPS}
        width={W}
        height={H}
      />

      <Folder name="Parts">
        <Composition
          id="MorPart"
          component={MorPart}
          durationInFrames={MOR_DURATION}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="NonMorPart"
          component={NonMorPart}
          durationInFrames={NON_MOR_DURATION}
          fps={FPS}
          width={W}
          height={H}
        />
      </Folder>

      <Folder name="Scenes">
        <Composition
          id="WelcomeIntro"
          component={WelcomeIntro}
          durationInFrames={WELCOME_DURATION}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="StatusTracker"
          component={StatusTracker}
          durationInFrames={210}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="ClosingCard"
          component={ClosingCard}
          durationInFrames={180}
          fps={FPS}
          width={W}
          height={H}
        />
      </Folder>
    </>
  );
};
