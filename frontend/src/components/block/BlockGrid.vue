<script setup lang="ts">
// Responsive grid of BlockSlots: fits as many columns of at least `min` as
// the area allows, dropping to one column when it's narrow.
withDefaults(defineProps<{ min?: string }>(), { min: "12rem" });
</script>

<template>
  <div class="block-grid" :style="{ '--block-min': min }">
    <slot />
  </div>
</template>
