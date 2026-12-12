import { qrpAuthSession } from "./auth/module";
import { qrpAuthLoading } from "./loading/module";

export const qrpAuth = {
  id: "qrp-auth",
  disableable: false,
  enabled: true,
  modules: {
    loading: qrpAuthLoading,
    auth: qrpAuthSession,
  },
} as const;
