<template>
  <div class="page">
    <header class="page__header">
      <h1>Rewards</h1>
      <p>An NFT for all your race wins. Fully on-chain rewards NFT to store your race results.</p>
    </header>

    <div v-if="!userStore.isConnected" class="page__connect">
      <p>Connect your wallet to view and claim rewards.</p>
      <BaseButton @click="connect" style="margin:auto">Connect Wallet</BaseButton>
    </div>

    <div v-else class="page__content">
      <div class="page__actions">
        <InputField v-model="claimPlace" placeholder="Enter place (1-3)" type="number" min="1" max="3" />
        <BaseButton @click="claimReward" :disabled="!claimPlace">Claim Reward</BaseButton>
      </div>

      <div class="page__rewards">
        <h3>Your Rewards</h3>
        <div v-if="loading" class="loading">Loading...</div>
        <RewardList v-else-if="userRewards.length" :rewards="userRewards" />
        <p v-else>No rewards found.</p>
      </div>

      <div class="page__rewards">
        <h3>All Rewards</h3>
        <div v-if="loading" class="loading">Loading...</div>
        <RewardList v-else-if="rewards.length" :rewards="rewards" />
        <p v-else>No rewards found.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import BaseButton from '@/components/BaseButton.vue'
import RewardList from '@/components/RewardList.vue'
import InputField from '@/components/InputField.vue'
import rewardsContract from '@/services/token'
import { onMounted, ref, watch } from 'vue'
import { useUserStore } from '@/stores'
import { connect } from '@/services/user'

const userStore = useUserStore()
const userRewards = ref([])
const rewards = ref([])
const loading = ref(false)
const claimPlace = ref('')

watch(() => userStore.isConnected, loadRewards)
onMounted(loadRewards)

async function loadRewards() {
  if (!userStore.isConnected) return
  
  loading.value = true
  
  try {
    // Load user rewards
    const rawUserRewards = await rewardsContract.listRewardsByOwner(userStore.address)
    userRewards.value = transformRewardsData(rawUserRewards)
    
    // Load all rewards
    const rawAllRewards = await rewardsContract.listAllRewards()
    rewards.value = transformRewardsData(rawAllRewards)
    
    console.log('User rewards:', userRewards.value)
    console.log('All rewards:', rewards.value)
  } catch (error) {
    console.error('Error loading rewards:', error)
  }
  
  loading.value = false
}

function transformRewardsData(contractRewards) {
  return contractRewards.map(reward => ({
    token: reward.tokenId.toString(),
    owner: reward.owner,
    tokenURI: reward.tokenURI,
    svg: `<div style="width: 100%; height: 200px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold;">Token #${reward.tokenId}</div>`,
    meta: {
      owner: reward.owner,
      tokenId: reward.tokenId,
      tokenURI: reward.tokenURI
    }
  }))
}

async function claimReward() {
  if (!userStore.isConnected || !claimPlace.value) return
  
  try {
    await rewardsContract.claim(Number(claimPlace.value))
    claimPlace.value = ''
    loadRewards()
  } catch (error) {
    console.error('Error claiming reward:', error)
  }
}
</script>

<style scoped lang="sass">
.page
  padding: 2rem
  max-width: 800px
  margin: 0 auto

  &__header
    text-align: center
    margin-bottom: 2rem
    
    h1
      font-size: 2.5rem
      font-weight: 600
      margin-bottom: 0.5rem
    
    p
      font-size: 1.1rem
      color: #666

  &__connect
    text-align: center
    padding: 2rem
    
    p
      margin-bottom: 1rem
      font-size: 1.1rem

  &__content
    display: flex
    flex-direction: column
    gap: 2rem

  &__actions
    display: flex
    gap: 1rem
    align-items: center
    flex-wrap: wrap

  &__rewards
    h3
      margin-bottom: 1rem
      font-size: 1.5rem

  .loading
    text-align: center
    padding: 1rem
    font-style: italic

  @media (max-width: 768px)
    padding: 1rem
    
    &__actions
      flex-direction: column
      align-items: stretch
</style>