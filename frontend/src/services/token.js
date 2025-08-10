import Contract from '@/services/contract'
import { CONTRACTS } from '@/const/contracts'
import { isAddressCorrect } from '@/utils/web3'

class RewardsContract {
  constructor() {
    this.contract = new Contract(CONTRACTS.token.address, CONTRACTS.token.abi)
  }

  async getBalance(address) {
    return this.contract.call('balanceOf', [address])
  }

  async getSupply() {
    return this.contract.call('totalSupply')
  }

  async claim(place) {
    return this.contract.send('claim', [place])
  }

  async listRewardsByOwner(address) {
    if (isAddressCorrect(address))
      return this.contract.call('listRewardsByOwner', [address])
    else
      return [];
  }

  async listAllRewards() {
    return this.contract.call('listAllRewards')
  }
}

const rewardsContract = new RewardsContract()

export default rewardsContract