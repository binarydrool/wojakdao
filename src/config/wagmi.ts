import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "WojakDAO",
  projectId: "PLACEHOLDER_PROJECT_ID",
  chains: [mainnet],
  ssr: true,
});
