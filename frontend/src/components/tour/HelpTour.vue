<script setup lang="ts">
// Guided tour: the floating "?" button dims the page and walks through each
// area one step at a time, spotlighting it and explaining it in a popover.
// Keys: ←/→ move between steps, Esc closes.
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";
import AppIcon from "../common/AppIcon.vue";
import IconButton from "../common/IconButton.vue";
import IconHelp from "~icons/material-symbols/question-mark-rounded";
import IconClose from "~icons/material-symbols/close-rounded";
import { rightSidebarOpen } from "../layout/rightSidebar";
import { placePopover } from "./placement";

interface Step {
  target: string;
  title: string;
  text: string;
  enter?: () => void;
}

const steps: Step[] = [
  {
    target: ".sidebar--left",
    title: "Navigation",
    text: "Your main sections live here. Collapse it to a thin rail with the arrow; it folds by itself on narrow windows.",
  },
  {
    target: ".content-header",
    title: "Header",
    text: "Page title on the left, search and quick actions on the right. When space runs short, the actions move to the top of the workspace, below a divider.",
  },
  {
    target: ".content-header__sidebar-toggle",
    title: "Right sidebar",
    text: "The right sidebar stays hidden to save space. This button opens it; it's only here while the sidebar is closed.",
    // The button only exists while the sidebar is closed (e.g. coming Back from the next step).
    enter: () => (rightSidebarOpen.value = false),
  },
  {
    target: "#sidebar-right",
    title: "Details panel",
    text: "Summaries and recent activity. Close it with its arrow.",
    enter: () => (rightSidebarOpen.value = true),
  },
  {
    target: ".content-canvas",
    title: "Workspace",
    text: "Each dotted box is a block slot, numbered per area: it shows where a block fits and how many each area holds. They reflow as the window changes size.",
  },
  {
    target: ".theme-switcher__trigger",
    title: "Themes",
    text: "Pick one of the color palettes. Your choice is remembered.",
  },
];

const index = ref(-1); // -1 = closed
const step = computed(() => steps[index.value]);
const isLast = computed(() => index.value === steps.length - 1);

const trigger = ref<HTMLButtonElement | null>(null);
const popover = ref<HTMLElement | null>(null);
const nextButton = ref<HTMLButtonElement | null>(null);
const spot = ref<DOMRect | null>(null);
const pos = ref({ top: 0, left: 0 });

const SPOT_PAD = 6;

async function place(): Promise<void> {
  if (!step.value) return;
  spot.value = document.querySelector(step.value.target)?.getBoundingClientRect() ?? null;
  await nextTick();
  if (!popover.value) return;
  const pad = SPOT_PAD;
  const target = spot.value && {
    top: spot.value.top - pad,
    left: spot.value.left - pad,
    width: spot.value.width + 2 * pad,
    height: spot.value.height + 2 * pad,
  };
  pos.value = placePopover(
    target,
    { width: popover.value.offsetWidth, height: popover.value.offsetHeight },
    { width: window.innerWidth, height: window.innerHeight },
  );
}

function setAppInert(inert: boolean): void {
  // Keeps Tab and clicks inside the tour; the tour itself is teleported to
  // <body>, outside #app.
  const app = document.getElementById("app");
  if (app) app.inert = inert;
}

function start(): void {
  index.value = 0;
}

function close(): void {
  index.value = -1;
}

function go(delta: number): void {
  const next = index.value + delta;
  if (next >= steps.length) close();
  else if (next >= 0) index.value = next;
}

function onKeydown(e: KeyboardEvent): void {
  if (e.key === "Escape") close();
  else if (e.key === "ArrowRight") go(1);
  else if (e.key === "ArrowLeft") go(-1);
  else return;
  e.preventDefault();
}

// Re-place when the window resizes or a layout transition (e.g. the right
// sidebar sliding in) finishes moving the target.
function listen(on: boolean): void {
  if (on) {
    window.addEventListener("resize", place);
    window.addEventListener("keydown", onKeydown);
    document.addEventListener("transitionend", place);
  } else {
    window.removeEventListener("resize", place);
    window.removeEventListener("keydown", onKeydown);
    document.removeEventListener("transitionend", place);
  }
}

watch(index, async (i, prev) => {
  const opening = i >= 0 && prev < 0;
  const closing = i < 0 && prev >= 0;
  if (opening) {
    listen(true);
    setAppInert(true);
  }
  if (closing) {
    listen(false);
    setAppInert(false);
    trigger.value?.focus();
    return;
  }
  step.value?.enter?.();
  await place();
  nextButton.value?.focus();
});

onBeforeUnmount(() => {
  listen(false);
  setAppInert(false);
});
</script>

<template>
  <button
    ref="trigger"
    type="button"
    class="help-button"
    aria-label="Open guided tour"
    aria-haspopup="dialog"
    title="Guided tour"
    @click="start"
  >
    <AppIcon :icon="IconHelp" :size="18" />
  </button>

  <Teleport to="body">
    <div v-if="step" class="tour">
      <div
        class="tour__spot"
        aria-hidden="true"
        :style="
          spot
            ? {
                top: `${spot.top - SPOT_PAD}px`,
                left: `${spot.left - SPOT_PAD}px`,
                width: `${spot.width + 2 * SPOT_PAD}px`,
                height: `${spot.height + 2 * SPOT_PAD}px`,
              }
            : { top: '50%', left: '50%', width: '0px', height: '0px' }
        "
      />
      <div
        ref="popover"
        class="tour__popover panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-text"
        :style="{ top: `${pos.top}px`, left: `${pos.left}px` }"
      >
        <div class="tour__head">
          <span class="tour__count">{{ index + 1 }} / {{ steps.length }}</span>
          <IconButton :icon="IconClose" label="Close tour" @click="close" />
        </div>
        <h2 id="tour-title" class="tour__title">{{ step.title }}</h2>
        <p id="tour-text" class="tour__text">{{ step.text }}</p>
        <div class="tour__actions">
          <button v-if="index > 0" type="button" class="tour__btn" @click="go(-1)">Back</button>
          <button ref="nextButton" type="button" class="tour__btn tour__btn--primary" @click="go(1)">
            {{ isLast ? "Done" : "Next" }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
