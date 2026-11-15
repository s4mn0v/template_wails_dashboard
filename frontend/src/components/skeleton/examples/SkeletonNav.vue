<script setup lang="ts">
// Example: left sidebar — brand and navigation groups, each in its own block
// slot. The user card is the sidebar footer (SkeletonNavFooter).
import BlockGrid from "../../block/BlockGrid.vue";
import BlockSlot from "../../block/BlockSlot.vue";
import SkeletonBlock from "../SkeletonBlock.vue";

const groups = [
  { label: "3.5rem", items: ["70%", "55%", "80%", "60%"] },
  { label: "4.5rem", items: ["65%", "75%", "50%"] },
];
</script>

<template>
  <BlockGrid aria-busy="true" aria-label="Loading navigation">
    <BlockSlot class="skeleton-row">
      <SkeletonBlock shape="circle" width="1.75rem" />
      <SkeletonBlock width="6rem" height="0.875rem" />
    </BlockSlot>

    <BlockSlot v-for="(group, g) in groups" :key="g" class="skeleton-stack skeleton-nav__group">
      <SkeletonBlock :width="group.label" height="0.5rem" />
      <div v-for="(w, i) in group.items" :key="i" class="skeleton-row">
        <SkeletonBlock width="1rem" height="1rem" />
        <SkeletonBlock :width="w" height="0.625rem" />
      </div>
    </BlockSlot>
  </BlockGrid>
</template>
