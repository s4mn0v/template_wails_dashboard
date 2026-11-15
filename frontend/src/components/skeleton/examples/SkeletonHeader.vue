<script setup lang="ts">
// Example: content header titles — page title + breadcrumb. Always stays in
// the header.
import BlockSlot from "../../block/BlockSlot.vue";
import SkeletonBlock from "../SkeletonBlock.vue";
</script>

<template>
  <BlockSlot class="skeleton-stack skeleton-header" aria-busy="true" aria-label="Loading title">
    <SkeletonBlock width="9rem" height="0.875rem" />
    <SkeletonBlock width="6rem" height="0.5rem" />
  </BlockSlot>
</template>
