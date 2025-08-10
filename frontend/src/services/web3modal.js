import { createWeb3Modal, defaultWagmiConfig } from '@web3modal/wagmi/vue'
import { base, baseSepolia, sepolia, localhost } from '@wagmi/core/chains'

const projectId = 'rewards' // <-- put your walletconnect projectId here

const chains = [localhost]
const wagmiConfig = defaultWagmiConfig({
  chains,
  projectId,
  appName: 'App',
})

export default createWeb3Modal({ wagmiConfig, projectId, chains })