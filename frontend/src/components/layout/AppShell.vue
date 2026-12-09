<script setup lang="ts">
// Root shell: a single floating glass main column stretched to the full
// window height. Filled through slots: #header (titles), #header-actions (move
// into the canvas when the column is narrow) and the default slot (the canvas).
import MainContent from "./MainContent.vue";
</script>

<template>
  <div class="app-shell">
    <MainContent>
      <template #header>
        <slot name="header" />
      </template>
      <!-- Forwarded only when filled, so an empty canvas toolbar never shows. -->
      <template v-if="$slots['header-actions']" #header-actions>
        <slot name="header-actions" />
      </template>
      <slot />
    </MainContent>
  </div>
</template>
