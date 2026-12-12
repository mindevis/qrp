import { qrpAuthLoading } from "./loading/module";

export const qrpAuth = {
  id: "qrp-auth",
  disableable: false,
  enabled: true,
  modules: {
    loading: qrpAuthLoading,
  },
} as const;
