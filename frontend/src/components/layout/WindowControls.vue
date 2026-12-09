<script setup lang="ts">
// Frameless-window controls: a thin strip at the top-right edge that slides
// down on hover / keyboard focus (pure CSS, see window-controls.css).
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { Window } from "@wailsio/runtime";
import AppIcon from "../common/AppIcon.vue";
import IconRestore from "~icons/material-symbols/filter-none-outline";
import IconDrag from "~icons/material-symbols/drag-indicator";
import IconMinimise from "~icons/material-symbols/remove-rounded";
import IconMaximise from "~icons/material-symbols/crop-square-outline";
import IconClose from "~icons/material-symbols/close-rounded";

const maximised = ref(false);
const maximiseIcon = computed(() => (maximised.value ? IconRestore : IconMaximise));
const maximiseLabel = computed(() => (maximised.value ? "Restaurar" : "Maximizar"));

async function sync() {
  try {
    maximised.value = await Window.IsMaximised();
  } catch {
    // keep the last known state
  }
}

// maximise/restore always resizes the webview, on every platform
onMounted(() => {
  sync();
  window.addEventListener("resize", sync);
});
onBeforeUnmount(() => window.removeEventListener("resize", sync));
</script>

<template>
  <div class="window-controls">
    <button
      type="button"
      class="window-controls__btn window-controls__handle"
      aria-label="Arrastrar ventana"
      @dblclick="Window.ToggleMaximise()"
    >
      <AppIcon :icon="IconDrag" :size="16" />
    </button>
    <button type="button" class="window-controls__btn" aria-label="Minimizar" @click="Window.Minimise()">
      <AppIcon :icon="IconMinimise" :size="16" />
    </button>
    <button type="button" class="window-controls__btn" :aria-label="maximiseLabel" @click="Window.ToggleMaximise()">
      <AppIcon :icon="maximiseIcon" :size="16" />
    </button>
    <button
      type="button"
      class="window-controls__btn window-controls__btn--close"
      aria-label="Cerrar"
      @click="Window.Close()"
    >
      <AppIcon :icon="IconClose" :size="16" />
    </button>
  </div>
</template>
