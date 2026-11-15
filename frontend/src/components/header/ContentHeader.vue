<script setup lang="ts">
// Thin bar above the canvas. Empty by design — fill it via the default slot.
// The shell owns the button at its end that shows/hides the right sidebar.
import GlassPanel from "../common/GlassPanel.vue";
import IconButton from "../common/IconButton.vue";
import IconPanelOpen from "~icons/material-symbols/right-panel-open-outline";
import IconPanelClose from "~icons/material-symbols/right-panel-close-outline";
import { rightSidebarOpen } from "../layout/rightSidebar";
</script>

<template>
  <GlassPanel tag="header" shadow="lg" class="content-header">
    <slot />
    <IconButton
      class="content-header__sidebar-toggle"
      :icon="rightSidebarOpen ? IconPanelClose : IconPanelOpen"
      :label="rightSidebarOpen ? 'Hide right sidebar' : 'Show right sidebar'"
      :aria-expanded="rightSidebarOpen"
      aria-controls="sidebar-right"
      @click="rightSidebarOpen = !rightSidebarOpen"
    />
  </GlassPanel>
</template>
