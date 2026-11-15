<script setup lang="ts">
// Example: collapsed left sidebar — one dot per icon, mirroring the expanded
// nav (brand, two groups, user). Swap the dots for real icon buttons.
const groups = [4, 3];
</script>

<template>
  <div class="skeleton-rail" aria-hidden="true">
    <span class="skeleton-rail__dot skeleton-rail__dot--brand" />
    <template v-for="(count, g) in groups" :key="g">
      <span class="skeleton-rail__sep" />
      <span v-for="i in count" :key="i" class="skeleton-rail__dot" />
    </template>
    <span class="skeleton-rail__dot skeleton-rail__dot--user" />
  </div>
</template>
