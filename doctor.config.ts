import type { ReactDoctorConfig } from "react-doctor/api";

// noinspection JSUnusedGlobalSymbols
export default {
  rules: {
    "react-doctor/no-giant-component": "off",
  },
  ignore: {
    overrides: [
      {
        // Only read by the svgo CLI from lint-staged and the format script,
        // so nothing in the app imports it.
        files: ["**/svgo.config.cjs"],
        rules: ["deslop/unused-file"],
      },
      {
        // The 6s spin is the wheel's whole reveal, not routine UI feedback;
        // the tick sounds and final segment are timed against it.
        files: ["**/src/components/wheel/WheelDisc.tsx"],
        rules: ["react-doctor/no-long-transition-duration"],
      },
      {
        // One-off celebration burst after a spin lands, so the pieces need
        // the full 3s to fall and fade instead of snapping away.
        files: ["**/src/components/wheel/PixelConfetti.tsx"],
        rules: ["react-doctor/no-long-transition-duration"],
      },
      {
        // Requests are deduped/cached per platform at module scope and every
        // setter is guarded by an active flag cleared in the effect's cleanup.
        files: ["**/src/lib/profileStats.ts"],
        rules: ["react-doctor/no-fetch-in-effect"],
      },
    ],
  },
} satisfies ReactDoctorConfig;
