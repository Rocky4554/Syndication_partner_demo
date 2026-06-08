import { loadFont } from "@remotion/google-fonts/DMSans";

// Load DM Sans at 400/600/700/800/900 weights — blocks rendering until ready
export const { fontFamily: DM_SANS } = loadFont("normal", {
  weights: ["400", "600", "700", "800", "900"],
  subsets: ["latin"],
});
