<script setup lang="ts">
// Example: header actions — search and a couple of buttons. Sits in the
// header on wide layouts and moves to the top of the canvas on narrow ones.
import BlockSlot from "../../block/BlockSlot.vue";
import SkeletonBlock from "../SkeletonBlock.vue";
</script>

<template>
  <BlockSlot class="skeleton-row skeleton-header-actions" aria-busy="true" aria-label="Loading actions">
    <SkeletonBlock shape="pill" width="11rem" height="1.75rem" />
    <SkeletonBlock shape="circle" width="1.75rem" />
    <SkeletonBlock shape="circle" width="1.75rem" />
  </BlockSlot>
</template>
