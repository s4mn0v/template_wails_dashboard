<script setup lang="ts">
// Thin bar above the canvas. Empty by design — fill it via the default slot.
// The shell owns the button at its end that opens the right sidebar; it only
// shows while the sidebar is closed (the sidebar has its own close arrow).
import { nextTick } from "vue";
import GlassPanel from "../common/GlassPanel.vue";
import IconButton from "../common/IconButton.vue";
import IconPanelOpen from "~icons/material-symbols/right-panel-open-outline";
import { rightSidebarOpen } from "../layout/rightSidebar";

async function openSidebar(): Promise<void> {
  rightSidebarOpen.value = true;
  await nextTick();
  // This button just disappeared: hand focus to the sidebar's close arrow.
  document.querySelector<HTMLElement>("#sidebar-right .sidebar__toggle")?.focus();
}
</script>

<template>
  <GlassPanel tag="header" shadow="lg" class="content-header">
    <slot />
    <IconButton
      v-if="!rightSidebarOpen"
      class="content-header__sidebar-toggle"
      :icon="IconPanelOpen"
      label="Show right sidebar"
      aria-expanded="false"
      aria-controls="sidebar-right"
      @click="openSidebar"
    />
  </GlassPanel>
</template>
