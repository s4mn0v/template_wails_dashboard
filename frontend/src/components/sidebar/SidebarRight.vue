<script setup lang="ts">
// Right floating sidebar. Hidden by default; opened from the button in the
// content header (see ContentHeader.vue). On wide windows it takes its place
// in the row, on narrow ones it slides in over the canvas.
import { nextTick } from "vue";
import GlassPanel from "../common/GlassPanel.vue";
import IconButton from "../common/IconButton.vue";
import IconChevronRight from "~icons/material-symbols/chevron-right";
import { rightSidebarOpen } from "../layout/rightSidebar";

async function closeSidebar(): Promise<void> {
  rightSidebarOpen.value = false;
  await nextTick();
  // The sidebar is now inert: give focus back to the header's open button.
  document.querySelector<HTMLElement>(".content-header__sidebar-toggle")?.focus();
}
</script>

<template>
  <GlassPanel
    id="sidebar-right"
    tag="aside"
    class="sidebar sidebar--right"
    :class="{ 'is-hidden': !rightSidebarOpen }"
    :inert="!rightSidebarOpen"
  >
    <IconButton
      class="sidebar__toggle"
      :icon="IconChevronRight"
      label="Hide sidebar"
      @click="closeSidebar"
    />
    <slot />
  </GlassPanel>
</template>
