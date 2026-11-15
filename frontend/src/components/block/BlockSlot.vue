<script setup lang="ts">
// Dotted placeholder marking where one block goes. Slots number themselves
// per panel ("Block 1", "Block 2"…), so a layout shows at a glance how many
// blocks each area holds. Place them in a BlockGrid to make them reflow.
</script>

<template>
  <div class="block-slot">
    <slot />
  </div>
</template>
