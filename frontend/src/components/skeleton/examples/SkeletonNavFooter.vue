<script setup lang="ts">
// Example: left sidebar footer — the user/account card, pinned to the bottom.
import BlockSlot from "../../block/BlockSlot.vue";
import SkeletonBlock from "../SkeletonBlock.vue";
</script>

<template>
  <BlockSlot class="skeleton-row" aria-busy="true" aria-label="Loading account">
    <SkeletonBlock shape="circle" width="2rem" />
    <div class="skeleton-stack skeleton-grow">
      <SkeletonBlock width="70%" height="0.625rem" />
      <SkeletonBlock width="45%" height="0.5rem" />
    </div>
  </BlockSlot>
</template>
