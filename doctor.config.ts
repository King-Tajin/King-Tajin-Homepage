import type { ReactDoctorConfig } from "react-doctor/api";

// noinspection JSUnusedGlobalSymbols
export default {
  rules: {
    "react-doctor/no-giant-component": "off",
  },
  ignore: {
    overrides: [
      {
        files: ["**/svgo.config.cjs"],
        rules: ["deslop/unused-file"],
      },
    ],
  },
} satisfies ReactDoctorConfig;
