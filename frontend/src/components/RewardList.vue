<template>
  <div class="reward-list">
    <div
        v-for="reward in rewards"
        class="reward-list__item"
        @click="onItemClick(reward)"
    >
      <div v-html="reward.svg" class="reward-list__item-icon"></div>

      <div class="reward-list__item-info">
        <div class="reward-list__item-title">
          {{ 'Reward' }}
          <NumberText>{{ reward.token }}</NumberText>
        </div>

        <a
            :href="`https://basescan.org/address/${reward.meta.owner}`"
            target="_blank"
            class="reward-list__item-description"
            @click.stop
        >{{ reward.owner }}</a>
      </div>
    </div>
  </div> 
</template>

<script setup>
import { useLayoutStore } from '@/stores'

defineProps({
  isLoading: {
    type: Boolean,
    default: true,
  },

  rewards: {
    type: Array,
    required: true,
  },
})

const layoutStore = useLayoutStore()

function onItemClick(item) {
  layoutStore.openModal('Info', { item })
}
</script>

<style scoped lang="sass">
.reward-list
  display: grid
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr
  grid-gap: 24px

  &__item
    position: relative
    display: flex
    flex-direction: column
    cursor: pointer
    width: 100%
    overflow: hidden
    background-color: $mainColor
    border: 1px solid $borderColor
    transition: transform 350ms ease
    animation: fadeIn 350ms ease

    &:hover
      transform: scale(1.02)

    &-icon
      height: auto
      width: 100%
      object-fit: cover
      position: relative

    &-info
      padding: 16px
      display: flex
      flex-direction: column
      gap: 8px

    &-title
      font-weight: 500
      font-size: 20px

    &-description
      color: grey
      word-break: break-all

    &.--loading
      &:after
        content: ''
        position: absolute
        width: 100%
        height: 100%
        top: 0
        left: 0
        background-color: #dddddd

      &:hover
        transform: none

      .reward-list__item-icon
        width: 100%
        height: 100%

  @media screen and (max-width: $breakpointTablet)
    grid-template-columns: 1fr 1fr 1fr

  @media screen and (max-width: $breakpointMobile)
    grid-template-columns: 1fr 1fr
    grid-gap: 16px

    &__item
      &-description
        font-size: 14px
</style>