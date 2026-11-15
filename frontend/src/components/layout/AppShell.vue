<script setup lang="ts">
// Root shell: left sidebar / main content / right sidebar, each a separate
// floating glass panel stretched to the full window height. Every region is
// empty by design and filled through a slot:
//   #sidebar-left, #sidebar-left-footer (pinned to its bottom),
//   #sidebar-left-rail (shown when it's collapsed),
//   #header (titles), #header-actions (move into the canvas
//   when the column is narrow), default (the canvas), #sidebar-right
import SidebarLeft from "../sidebar/SidebarLeft.vue";
import SidebarRight from "../sidebar/SidebarRight.vue";
import MainContent from "./MainContent.vue";
</script>

<template>
  <div class="app-shell">
    <SidebarLeft>
      <slot name="sidebar-left" />
      <!-- Forwarded only when filled, so no stray divider shows. -->
      <template v-if="$slots['sidebar-left-footer']" #footer>
        <slot name="sidebar-left-footer" />
      </template>
      <template #rail>
        <slot name="sidebar-left-rail" />
      </template>
    </SidebarLeft>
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
    <SidebarRight>
      <slot name="sidebar-right" />
    </SidebarRight>
  </div>
</template>
