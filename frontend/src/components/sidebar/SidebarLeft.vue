<script setup lang="ts">
// Left floating sidebar. Empty by design — fill it via the default slot.
// Carries its own collapse toggle, so it stays self-contained regardless of
// how narrow the window gets.
import { computed, onBeforeUnmount, ref } from "vue";
import GlassPanel from "../common/GlassPanel.vue";
import IconButton from "../common/IconButton.vue";
import IconChevronLeft from "~icons/material-symbols/chevron-left";
import IconChevronRight from "~icons/material-symbols/chevron-right";

// Narrow windows start (and drop back) to the thin rail; the user can still
// expand it by hand.
const narrow = window.matchMedia("(max-width: 640px)");
const collapsed = ref(narrow.matches);
const onNarrowChange = (e: MediaQueryListEvent) => (collapsed.value = e.matches);
narrow.addEventListener("change", onNarrowChange);
onBeforeUnmount(() => narrow.removeEventListener("change", onNarrowChange));

const toggleIcon = computed(() => (collapsed.value ? IconChevronRight : IconChevronLeft));
</script>

<template>
  <GlassPanel tag="aside" class="sidebar sidebar--left" :class="{ 'is-collapsed': collapsed }">
    <IconButton
      class="sidebar__toggle"
      :icon="toggleIcon"
      :label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
      :aria-expanded="!collapsed"
      @click="collapsed = !collapsed"
    />
    <template v-if="!collapsed">
      <slot />
      <!-- Pinned to the bottom (e.g. user/account), below a divider. -->
      <div v-if="$slots.footer" class="sidebar__footer">
        <slot name="footer" />
      </div>
    </template>
    <!-- Collapsed: icon-only version of the content (e.g. nav icons). -->
    <slot v-else name="rail" />
  </GlassPanel>
</template>
