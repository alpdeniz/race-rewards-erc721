// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://hardhat.org/ignition

import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import { parseEther } from "viem";

const URI_BASE = "https://example.com"

const RewardModule = buildModule("RewardModule", (m) => {
  const uriBase = m.getParameter("uriBase", URI_BASE);

  const reward = m.contract("Reward", [uriBase]);

  m.call(reward, "claim", [1]);

  return { reward };
});

export default RewardModule;
