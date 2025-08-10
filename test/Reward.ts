import {
  time,
  loadFixture,
} from "@nomicfoundation/hardhat-toolbox-viem/network-helpers";
import { expect } from "chai";
import hre from "hardhat";
import { getAddress, parseGwei } from "viem";

const DEFAULT_URI_BASE = "https://example.com";

describe("Reward", function () {

  async function deployRewardFixture() {

    // Contracts are deployed using the first signer/account by default
    const [owner, otherAccount] = await hre.viem.getWalletClients();

    const reward = await hre.viem.deployContract("Reward", [DEFAULT_URI_BASE]);
    const publicClient = await hre.viem.getPublicClient();
    return {
      reward,
      owner,
      otherAccount,
      publicClient,
    };
  }

  describe("Deployment", function () {

    it("Should have the correct owner", async function () {
      const { reward, owner } = await deployRewardFixture();

      expect(await reward.read.owner()).to.equal(
        getAddress(owner.account.address)
      );
    });
  });

  describe("Owner methods", function () {

    it("Should not allow non owners to set base uri", async function () {
      const { reward, otherAccount } = await deployRewardFixture();

      const rewardAsOtherAccount = await hre.viem.getContractAt(
        "Reward",
        reward.address,
        { client: { wallet: otherAccount } }
      );

      await expect(rewardAsOtherAccount.write.setURIBase(["abc"])).to.be.rejectedWith("OwnableUnauthorizedAccount")
    });

    it("Should set the base uri", async function () {
      const { reward, owner } = await deployRewardFixture();

      await reward.write.setURIBase(["abc"])

      expect(await reward.read.getTokenURI([1n])).to.equal("abc/place-1.json");
    });
  });

  describe("User methods", function () {

    it("Should be able to make a reward claim", async function () {
      const { reward, otherAccount } = await deployRewardFixture();

      expect(await reward.read.balanceOf([otherAccount.account.address])).to.equal(0n)

      const rewardAsOtherAccount = await hre.viem.getContractAt(
        "Reward",
        reward.address,
        { client: { wallet: otherAccount } }
      );
      await rewardAsOtherAccount.write.claim([1n])
      
      expect(await reward.read.balanceOf([otherAccount.account.address])).to.equal(1n)
    });

    it("Should be able to list all tokens", async function () {
      const { reward, otherAccount } = await deployRewardFixture();

      // user reward
      const rewardAsOtherAccount = await hre.viem.getContractAt(
        "Reward",
        reward.address,
        { client: { wallet: otherAccount } }
      );
      await rewardAsOtherAccount.write.claim([1n])
      
      const tokens = await reward.read.listAllRewards()
      expect(tokens.length).to.equal(1);
      expect(tokens[0].tokenURI.indexOf("example")).to.be.greaterThan(-1);
    });
  });
});
