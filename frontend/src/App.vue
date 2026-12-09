<script setup lang="ts">
import AppShell from "./components/layout/AppShell.vue";
import WindowControls from "./components/layout/WindowControls.vue";
import ThemeSwitcher from "./components/theme/ThemeSwitcher.vue";
import HelpTour from "./components/tour/HelpTour.vue";
// Example skeletons showing how each region is meant to be filled — swap
// them for real components (or render them while data loads).
import SkeletonHeader from "./components/skeleton/examples/SkeletonHeader.vue";
import SkeletonHeaderActions from "./components/skeleton/examples/SkeletonHeaderActions.vue";
import SkeletonDashboard from "./components/skeleton/examples/SkeletonDashboard.vue";
</script>

<template>
  <AppShell>
    <template #header><SkeletonHeader /></template>
    <template #header-actions><SkeletonHeaderActions /></template>
    <SkeletonDashboard />
  </AppShell>
  <WindowControls />
  <div class="floating-actions">
    <HelpTour />
    <ThemeSwitcher />
  </div>
</template>
