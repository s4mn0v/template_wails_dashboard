<script setup lang="ts">
// Central column: header bar + canvas, stacked, filling the full column
// height. Both are empty by design — fill the header via the #header slot
// (titles), #header-actions (search, buttons…) and the canvas via the
// default slot. When the column gets narrow, the header keeps only the
// titles and the actions move to the top of the canvas, above a divider.
import { onBeforeUnmount, onMounted, ref } from "vue";
import GlassPanel from "../common/GlassPanel.vue";
import ContentHeader from "../header/ContentHeader.vue";

// Measured on the column, not the window: opening a sidebar also shrinks it.
const COMPACT_BELOW_PX = 640;

const root = ref<HTMLElement | null>(null);
const compact = ref(false);
const observer = new ResizeObserver(([entry]) => {
  compact.value = entry.contentRect.width < COMPACT_BELOW_PX;
});
onMounted(() => observer.observe(root.value!));
onBeforeUnmount(() => observer.disconnect());
</script>

<template>
  <main ref="root" class="main-content">
    <ContentHeader>
      <slot name="header" />
      <!-- Teleport moves the same instance (state kept) instead of re-mounting it. -->
      <Teleport defer to="#canvas-actions" :disabled="!compact">
        <slot name="header-actions" />
      </Teleport>
    </ContentHeader>
    <GlassPanel tag="section" class="content-canvas">
      <div v-show="compact && $slots['header-actions']" id="canvas-actions" class="content-canvas__actions" />
      <slot />
    </GlassPanel>
  </main>
</template>
